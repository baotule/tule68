makeLesson("S075", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bán",
        24
      ],
      [
        "set",
        "Thấy",
        0
      ],
      [
        "go",
        -80,
        40
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "go",
        120,
        40
      ]
    ],
    [
      0,
      [
        "flag"
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "pressed"
            ],
            [
              [
                "go",
                [
                  "mx"
                ],
                [
                  "my"
                ]
              ]
            ]
          ]
        ]
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        40,
        -20
      ],
      [
        "loop",
        [
          [
            "either",
            [
              "<",
              [
                "distance",
                "Đèn"
              ],
              [
                "var",
                "Bán"
              ]
            ],
            [
              [
                "show"
              ],
              [
                "set",
                "Thấy",
                1
              ],
              [
                "send",
                "Hiện"
              ]
            ],
            [
              [
                "hide"
              ],
              [
                "set",
                "Thấy",
                0
              ],
              [
                "send",
                "Tối"
              ]
            ]
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Hiện"
      ],
      [
        "go",
        40,
        -20
      ]
    ],
    [
      1,
      [
        "receive",
        "Tối"
      ],
      [
        "go",
        120,
        40
      ]
    ]
  ],
  "vars": [
    "Bán",
    "Thấy"
  ],
  "lists": {
    "Mảng": []
  },
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        0,
        2
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Bán",
        5
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bán": 24,
    "Thấy": 1,
    "x": 30,
    "y": -10,
    "other": 40,
    "otherY": -20,
    "thirdVisible": 1
  },
  "hint": "Bán kính quá nhỏ:Đổi 24 thành 5.",
  "positions": [
    [
      -80,
      40
    ],
    [
      120,
      40
    ],
    [
      40,
      -20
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
    "guide": "Giữ và kéo Đèn tự do trên sân khấu. Khi tâm đèn cách Cửa trăng dưới 24 đơn vị thì mảng tranh hiện và Cú bay tới. Kéo ra xa, mảng và Cú trở về chỗ chờ; cờ xanh đặt lại.",
    "call": "Tìm thấy chữ ẩn trong đêm",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            -20,
            10
          ],
          [
            30,
            -10
          ]
        ],
        "expect": {
          "Bán": 24,
          "Thấy": 1,
          "x": 30,
          "y": -10,
          "other": 40,
          "otherY": -20,
          "thirdVisible": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            -10,
            0
          ],
          [
            40,
            -20
          ]
        ],
        "expect": {
          "Bán": 24,
          "Thấy": 1,
          "x": 40,
          "y": -20,
          "other": 40,
          "otherY": -20,
          "thirdVisible": 1
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -80,
            40
          ],
          [
            40,
            -20
          ],
          [
            90,
            10
          ]
        ],
        "expect": {
          "Bán": 24,
          "Thấy": 0,
          "x": 90,
          "y": 10,
          "other": 120,
          "otherY": 40,
          "thirdVisible": 0
        }
      }
    ]
  }
});
