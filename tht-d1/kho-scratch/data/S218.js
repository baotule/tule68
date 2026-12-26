makeLesson("S218", {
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
        "Giữ",
        0
      ],
      [
        "set",
        "Hàng",
        0
      ],
      [
        "go",
        -30,
        10
      ],
      [
        "say",
        "Kéo thẻ"
      ],
      [
        "loop",
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Khóa"
              ],
              0
            ],
            [
              [
                "either",
                [
                  "pressed"
                ],
                [
                  [
                    "go",
                    [
                      "mx"
                    ],
                    10
                  ],
                  [
                    "set",
                    "Giữ",
                    1
                  ]
                ],
                [
                  [
                    "if",
                    [
                      "=",
                      [
                        "var",
                        "Giữ"
                      ],
                      1
                    ],
                    [
                      [
                        "set",
                        "Khóa",
                        1
                      ],
                      [
                        "set",
                        "Thẻ",
                        [
                          "/",
                          [
                            "pos"
                          ],
                          12
                        ]
                      ],
                      [
                        "set",
                        "Hàng",
                        [
                          "×",
                          [
                            "var",
                            "Thẻ"
                          ],
                          3
                        ]
                      ],
                      [
                        "send",
                        "Đọc"
                      ]
                    ]
                  ]
                ]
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
      1,
      [
        "receive",
        "Đọc"
      ],
      [
        "say",
        [
          "join",
          "Tổng ",
          [
            "var",
            "Hàng"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "flag"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Thẻ",
    "Hàng",
    "Giữ"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa",
    "Giữ"
  ],
  "bugs": [
    {
      "path": [
        0,
        7,
        1,
        0,
        2,
        0,
        3,
        0,
        2,
        2,
        2
      ],
      "kind": "variable",
      "wrong": [
        "×",
        [
          "var",
          "Thẻ"
        ],
        2
      ]
    }
  ],
  "count": 1,
  "tests": {
    "x": 48,
    "y": 10,
    "startX": -30,
    "Thẻ": 4,
    "Hàng": 12,
    "Giữ": 1,
    "Khóa": 1,
    "say": "Tổng 12"
  },
  "hint": "Nhân thành 2:Đổi số hàng từ 3 thành 2.",
  "positions": [
    [
      -30,
      10
    ],
    [
      110,
      30
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36
  ],
  "layers": [
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Giữ thẻ rồi kéo ngang. Thả ở x 48 thì số là 4 và tổng ba hàng là 12. Thả ở x 24 thì tổng 6. Thả tại chỗ thì tổng 0.",
    "call": "Thỏ đọc tổng ba hàng",
    "alt": 4,
    "gestures": [
      {
        "kind": "drag",
        "path": [
          [
            -30,
            10
          ],
          [
            10,
            10
          ],
          [
            48,
            10
          ]
        ],
        "expect": {
          "x": 48,
          "y": 10,
          "startX": -30,
          "Thẻ": 4,
          "Hàng": 12,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Tổng 12"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -30,
            10
          ],
          [
            0,
            10
          ],
          [
            24,
            10
          ]
        ],
        "expect": {
          "x": 24,
          "y": 10,
          "startX": -30,
          "Thẻ": 2,
          "Hàng": 6,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Tổng 6"
        }
      },
      {
        "kind": "drag",
        "path": [
          [
            -30,
            10
          ],
          [
            -10,
            10
          ],
          [
            0,
            10
          ]
        ],
        "expect": {
          "x": 0,
          "y": 10,
          "startX": -30,
          "Thẻ": 0,
          "Hàng": 0,
          "Giữ": 1,
          "Khóa": 1,
          "say": "Tổng 0"
        }
      }
    ]
  }
});
