makeLesson("S284", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Bật",
        0
      ],
      [
        "set",
        "Hạn",
        6
      ],
      [
        "set",
        "Giờ",
        0
      ],
      [
        "set",
        "Nháy",
        0
      ],
      [
        "set",
        "Thêm",
        0
      ],
      [
        "set",
        "Tắt",
        0
      ],
      [
        "set",
        "Cảnh",
        0
      ],
      [
        "wipe",
        "Dãy"
      ],
      [
        "effect",
        "BRIGHTNESS",
        -65
      ],
      [
        "say",
        "Bật đèn"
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
            "Bật"
          ],
          0
        ],
        [
          [
            "set",
            "Bật",
            1
          ],
          [
            "set",
            "Giờ",
            0
          ],
          [
            "set",
            "Hạn",
            6
          ],
          [
            "set",
            "Tắt",
            0
          ],
          [
            "set",
            "Thêm",
            0
          ],
          [
            "set",
            "Cảnh",
            0
          ],
          [
            "wipe",
            "Dãy"
          ],
          [
            "effect",
            "BRIGHTNESS",
            0
          ],
          [
            "send",
            "Đếm"
          ]
        ],
        [
          [
            "if",
            [
              "=",
              [
                "var",
                "Nháy"
              ],
              1
            ],
            [
              [
                "if",
                [
                  "=",
                  [
                    "var",
                    "Thêm"
                  ],
                  0
                ],
                [
                  [
                    "set",
                    "Thêm",
                    3
                  ],
                  [
                    "add",
                    "Hạn",
                    3
                  ],
                  [
                    "set",
                    "Nháy",
                    0
                  ],
                  [
                    "effect",
                    "BRIGHTNESS",
                    0
                  ],
                  [
                    "say",
                    "Thêm 3"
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
        "receive",
        "Đếm"
      ],
      [
        "until",
        [
          "=",
          [
            "var",
            "Giờ"
          ],
          [
            "var",
            "Hạn"
          ]
        ],
        [
          [
            "wait",
            1
          ],
          [
            "add",
            "Giờ",
            1
          ],
          [
            "if",
            [
              ">",
              [
                "var",
                "Giờ"
              ],
              [
                "-",
                [
                  "var",
                  "Hạn"
                ],
                3
              ]
            ],
            [
              [
                "if",
                [
                  "<",
                  [
                    "var",
                    "Giờ"
                  ],
                  [
                    "var",
                    "Hạn"
                  ]
                ],
                [
                  [
                    "set",
                    "Nháy",
                    1
                  ],
                  [
                    "add",
                    "Cảnh",
                    1
                  ],
                  [
                    "push",
                    [
                      "var",
                      "Giờ"
                    ],
                    "Dãy"
                  ],
                  [
                    "together",
                    "Nháy"
                  ]
                ]
              ]
            ]
          ]
        ]
      ],
      [
        "set",
        "Nháy",
        0
      ],
      [
        "set",
        "Tắt",
        [
          "var",
          "Giờ"
        ]
      ],
      [
        "set",
        "Bật",
        0
      ],
      [
        "send",
        "Hết"
      ]
    ],
    [
      0,
      [
        "receive",
        "Nháy"
      ],
      [
        "effect",
        "BRIGHTNESS",
        -35
      ],
      [
        "say",
        "Sắp tắt"
      ],
      [
        "wait",
        0.18
      ],
      [
        "effect",
        "BRIGHTNESS",
        0
      ]
    ],
    [
      0,
      [
        "receive",
        "Hết"
      ],
      [
        "effect",
        "BRIGHTNESS",
        -65
      ],
      [
        "say",
        [
          "join",
          "Hết ",
          [
            "var",
            "Tắt"
          ]
        ]
      ]
    ],
    [
      3,
      [
        "receive",
        "Hết"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Bật",
    "Hạn",
    "Giờ",
    "Nháy",
    "Thêm",
    "Tắt",
    "Cảnh"
  ],
  "lists": {
    "Dãy": []
  },
  "hiddenVars": [
    "Bật"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        3,
        0,
        2,
        0,
        2,
        1
      ],
      "kind": "variable",
      "wrong": [
        "add",
        "Hạn",
        0
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Bật": 0,
    "Hạn": 9,
    "Giờ": 9,
    "Nháy": 0,
    "Thêm": 3,
    "Tắt": 9,
    "Cảnh": 3,
    "list": "4,7,8",
    "brightness": -65,
    "say": "Hết 9"
  },
  "hint": "Không cộng hạn:Đổi cộng 3 thành cộng 0.",
  "positions": [
    [
      -20,
      -10
    ],
    [
      -125,
      -85
    ],
    [
      145,
      55
    ],
    [
      115,
      -65
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    36,
    36
  ],
  "layers": [
    4,
    2,
    3,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Đèn để bật. Đồng hồ đếm từng giây; ở hai giây trước hạn đèn nháy và báo. Bấm Đèn đúng lúc đang nháy để kéo dài 3 giây (chỉ một lần); bấm sớm thì không kéo dài. Chờ tới hạn, đèn tự tắt.",
    "call": "Đèn tắt sau thời gian không hoạt động",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Nháy": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Tắt": 9
            }
          }
        ],
        "expect": {
          "Bật": 0,
          "Hạn": 9,
          "Giờ": 9,
          "Nháy": 0,
          "Thêm": 3,
          "Tắt": 9,
          "Cảnh": 3,
          "list": "4,7,8",
          "brightness": -65,
          "say": "Hết 9"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Giờ": 2
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Tắt": 6
            }
          }
        ],
        "expect": {
          "Bật": 0,
          "Hạn": 6,
          "Giờ": 6,
          "Nháy": 0,
          "Thêm": 0,
          "Tắt": 6,
          "Cảnh": 2,
          "list": "4,5",
          "brightness": -65,
          "say": "Hết 6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Tắt": 6
            }
          }
        ],
        "expect": {
          "Bật": 0,
          "Hạn": 6,
          "Giờ": 6,
          "Nháy": 0,
          "Thêm": 0,
          "Tắt": 6,
          "Cảnh": 2,
          "list": "4,5",
          "brightness": -65,
          "say": "Hết 6"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Nháy": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Giờ": 7,
              "Nháy": 1
            }
          },
          {
            "actor": 0
          },
          {
            "waitVar": {
              "Tắt": 9
            }
          }
        ],
        "expect": {
          "Bật": 0,
          "Hạn": 9,
          "Giờ": 9,
          "Nháy": 0,
          "Thêm": 3,
          "Tắt": 9,
          "Cảnh": 3,
          "list": "4,7,8",
          "brightness": -65,
          "say": "Hết 9"
        }
      }
    ]
  },
  "dense": true
});
