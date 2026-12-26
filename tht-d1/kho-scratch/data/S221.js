makeLesson("S221", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Phút",
        65
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Dư",
        0
      ],
      [
        "dir",
        90
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "add",
        "Phút",
        65
      ],
      [
        "if",
        [
          ">",
          [
            "var",
            "Phút"
          ],
          195
        ],
        [
          [
            "set",
            "Phút",
            65
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          [
            "var",
            "Phút"
          ],
          " phút"
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Dư",
        [
          "var",
          "Phút"
        ]
      ],
      [
        "repeat",
        [
          "math",
          "floor",
          [
            "/",
            [
              "var",
              "Phút"
            ],
            60
          ]
        ],
        [
          [
            "add",
            "Giờ",
            1
          ],
          [
            "add",
            "Dư",
            -60
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          [
            "join",
            [
              "var",
              "Giờ"
            ],
            " giờ "
          ],
          [
            "join",
            [
              "var",
              "Dư"
            ],
            " phút"
          ]
        ]
      ],
      [
        "send",
        "Lẻ"
      ]
    ],
    [
      0,
      [
        "receive",
        "Lẻ"
      ],
      [
        "dir",
        [
          "×",
          6,
          [
            "var",
            "Dư"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Phút",
    "Giờ",
    "Dư"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        4,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Dư",
        -50
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Phút": 130,
    "Giờ": 2,
    "Dư": 10,
    "say": "2 giờ 10 phút",
    "dir": 60
  },
  "hint": "Giờ tròn:Thử 120 phút, phần dư phải bằng 0.",
  "positions": [
    [
      -100,
      15
    ],
    [
      125,
      -60
    ]
  ],
  "upright": false,
  "sizes": [
    48,
    36
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Chạm Đồng hồ để chọn 65, 130 hoặc 195 phút. Bấm Rô-bốt: tách từng nhóm 60 phút, đếm giờ và giữ số phút còn lại; đồng hồ nghiêng theo số phút lẻ.",
    "call": "Đồng hồ báo đủ giờ và phút lẻ",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Phút": 130,
          "Giờ": 2,
          "Dư": 10,
          "say": "2 giờ 10 phút",
          "dir": 60
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Phút": 65,
          "Giờ": 1,
          "Dư": 5,
          "dir": 30
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "actor": 0
          },
          {
            "actor": 1
          }
        ],
        "expect": {
          "Phút": 195,
          "Giờ": 3,
          "Dư": 15,
          "dir": 90
        }
      }
    ]
  }
});
