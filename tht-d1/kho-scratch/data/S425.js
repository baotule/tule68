makeLesson("S425", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Hạn",
        3
      ],
      [
        "set",
        "Lần",
        0
      ],
      [
        "set",
        "Tránh",
        0
      ],
      [
        "set",
        "Mới",
        0
      ],
      [
        "say",
        "Chọn chai"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "add",
        "Lần",
        1
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Lần"
          ],
          [
            "var",
            "Hạn"
          ]
        ],
        [
          [
            "set",
            "Lần",
            1
          ],
          [
            "add",
            "Mới",
            1
          ],
          [
            "send",
            "Đổi"
          ]
        ],
        [
          [
            "add",
            "Tránh",
            1
          ]
        ]
      ],
      [
        "say",
        [
          "join",
          "Tránh ",
          [
            "var",
            "Tránh"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Tránh"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ],
        [
          [
            "say",
            [
              "join",
              "Tránh ",
              [
                "var",
                "Tránh"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "flag"
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      2,
      [
        "receive",
        "Đổi"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Hạn",
    "Lần",
    "Tránh",
    "Mới",
    "i"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "i"
  ],
  "bugs": [
    {
      "path": [
        0,
        3
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Hạn",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 0,
    "Hạn": 3,
    "Lần": 1,
    "Tránh": 3,
    "Mới": 1,
    "say": "Tránh 3",
    "x": -40,
    "startX": -40
  },
  "hint": "Hạn còn một:Đổi hạn dùng lại từ 3 thành 1.",
  "positions": [
    [
      -40,
      0
    ],
    [
      90,
      20
    ],
    [
      10,
      -30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    50
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Bình mỗi lần dùng chai. Còn trong hạn 3 thì cộng số chai đã tránh. Lần thứ tư đổi chai mới và đếm lại từ một. Hai lần thì tránh 2. Bấm Bạn nhỏ khi chưa dùng thì được nhắc.",
    "call": "Đếm số chai đã tránh dùng thêm",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 0,
          "Hạn": 3,
          "Lần": 1,
          "Tránh": 3,
          "Mới": 1,
          "say": "Tránh 3",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Khóa": 0,
          "Hạn": 3,
          "Lần": 2,
          "Tránh": 2,
          "Mới": 0,
          "say": "Tránh 2",
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Hạn": 3,
          "Lần": 0,
          "Tránh": 0,
          "Mới": 0,
          "say": "Chưa chọn",
          "x": -40,
          "startX": -40
        }
      }
    ]
  }
});
