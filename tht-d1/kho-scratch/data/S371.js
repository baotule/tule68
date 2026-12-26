makeLesson("S371", {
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
        "Yêu",
        1
      ],
      [
        "set",
        "Tầng",
        0
      ],
      [
        "say",
        "Chọn màu"
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Yêu"
          ],
          1
        ],
        [
          [
            "add",
            "Tầng",
            1
          ],
          [
            "set",
            "Yêu",
            [
              "-",
              3,
              [
                "var",
                "Yêu"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Tầng ",
              [
                "var",
                "Tầng"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Sai màu"
          ]
        ]
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Yêu"
          ],
          2
        ],
        [
          [
            "add",
            "Tầng",
            1
          ],
          [
            "set",
            "Yêu",
            [
              "-",
              3,
              [
                "var",
                "Yêu"
              ]
            ]
          ],
          [
            "say",
            [
              "join",
              "Tầng ",
              [
                "var",
                "Tầng"
              ]
            ]
          ]
        ],
        [
          [
            "say",
            "Sai màu"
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
        "if",
        [
          "=",
          [
            "var",
            "Tầng"
          ],
          0
        ],
        [
          [
            "say",
            "Chưa chọn"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Yêu",
    "Tầng",
    "i"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Khóa",
    "i"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Yêu",
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Yêu": 1,
    "Tầng": 4,
    "Khóa": 0,
    "say": "Tầng 4",
    "x": -20,
    "startX": -20
  },
  "hint": "Không đổi màu:Đổi phép lật màu thành luôn đặt 1.",
  "positions": [
    [
      -20,
      10
    ],
    [
      90,
      20
    ],
    [
      -80,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    70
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
    "guide": "Màu yêu cầu bắt đầu là 1. Bấm Ngọc khi đang cần 1, bấm Lá sen khi đang cần 2. Đủ bốn lần xen màu thì tầng 4. Hai lần thì tầng 2. Bấm Lá sen ngay từ đầu thì sai màu. Bấm Ếch khi chưa nhặt thì được nhắc.",
    "call": "Chuỗi xen màu quyết định tầng tới",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Yêu": 1,
          "Tầng": 4,
          "Khóa": 0,
          "say": "Tầng 4",
          "x": -20,
          "startX": -20
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          },
          {
            "actor": 2
          }
        ],
        "expect": {
          "Yêu": 1,
          "Tầng": 2,
          "Khóa": 0,
          "say": "Tầng 2",
          "x": -20,
          "startX": -20
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          }
        ],
        "expect": {
          "Yêu": 1,
          "Tầng": 0,
          "Khóa": 0,
          "say": "Sai màu",
          "x": -20,
          "startX": -20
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
          "Yêu": 1,
          "Tầng": 0,
          "Khóa": 0,
          "say": "Chưa chọn",
          "x": -20,
          "startX": -20
        }
      }
    ]
  }
});
