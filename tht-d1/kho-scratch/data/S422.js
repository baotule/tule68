makeLesson("S422", {
  "scripts": [
    [
      2,
      [
        "flag"
      ],
      [
        "set",
        "Nghỉ",
        1
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Nghỉ",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Nghỉ"
            ],
            3
          ]
        ]
      ],
      [
        "nextCostume"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "send",
        "Thả"
      ]
    ],
    [
      0,
      [
        "receive",
        "Thả"
      ],
      [
        "go",
        -140,
        -35
      ],
      [
        "set",
        "Trôi",
        0
      ],
      [
        "glide",
        0.45,
        -100,
        -35
      ],
      [
        "repeat",
        [
          "var",
          "Nghỉ"
        ],
        [
          [
            "dx",
            10
          ],
          [
            "add",
            "Trôi",
            10
          ],
          [
            "wait",
            0.25
          ]
        ]
      ],
      [
        "glide",
        0.45,
        [
          "+",
          [
            "pos"
          ],
          40
        ],
        -35
      ],
      [
        "set",
        "Tổng",
        [
          "+",
          80,
          [
            "var",
            "Trôi"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Nghỉ",
    "Trôi",
    "Tổng"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        3,
        5,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Trôi",
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Nghỉ": 2,
    "Trôi": 20,
    "Tổng": 100,
    "x": -40
  },
  "hint": "Dòng nhanh:Thử mỗi nhịp trôi 15 bước.",
  "positions": [
    [
      -140,
      -35
    ],
    [
      170,
      -120
    ],
    [
      0,
      -135
    ]
  ],
  "upright": true,
  "sizes": [
    25,
    25,
    100
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm phao chọn nghỉ 1,2,3 nhịp. Bấm Cá thả thuyền: chèo 40 bước, nghỉ n nhịp (dòng nước đưa đi 10 bước mỗi nhịp), rồi chèo 40 bước. Đo riêng Trôi và Tổng, mỗi lượt trở về x=-140.",
    "call": "Tách phần đường do dòng nước đưa đi",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Nghỉ": 2,
          "Trôi": 20,
          "Tổng": 100,
          "x": -40
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          },
          {
            "delay": 2
          }
        ],
        "expect": {
          "Nghỉ": 1,
          "Trôi": 10,
          "Tổng": 90,
          "x": -50
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "delay": 2.4
          }
        ],
        "expect": {
          "Nghỉ": 3,
          "Trôi": 30,
          "Tổng": 110,
          "x": -30
        }
      }
    ]
  }
});
